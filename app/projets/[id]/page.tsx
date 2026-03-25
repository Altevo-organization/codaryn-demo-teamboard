'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, CheckSquare, Users } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import ProgressBar from '@/components/ui/ProgressBar'
import StatusBadge from '@/components/ui/StatusBadge'
import MemberAvatar from '@/components/ui/MemberAvatar'
import PriorityBadge from '@/components/ui/PriorityBadge'
import { projects, members, tasks, type TaskStatus } from '@/lib/data'

const statusGroups: TaskStatus[] = ['En cours', 'À faire', 'Terminé']

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
}

export default function ProjetDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'taches' | 'membres'>('taches')

  const project = projects.find(p => p.id === params.id)

  if (!project) {
    return (
      <AppShell>
        <div className="p-6 text-white/50">Projet introuvable</div>
      </AppShell>
    )
  }

  const projectTasks = tasks.filter(t => t.projectId === project.id)
  const projectMembers = members.filter(m => project.memberIds.includes(m.id))

  return (
    <AppShell>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Projets
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-6 mb-6"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: project.color }}
              />
              <h1 className="text-2xl font-bold text-white">{project.name}</h1>
            </div>
            <StatusBadge status={project.status} />
          </div>
          <p className="text-sm text-white/50 mb-5 leading-relaxed">{project.description}</p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-white/40">Progression</span>
            <span className="text-xs font-bold ml-auto" style={{ color: project.color }}>{project.progress}%</span>
          </div>
          <ProgressBar value={project.progress} color={project.color} height="md" />
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {[
            { label: 'Tâches totales', value: project.tasksTotal, icon: <CheckSquare className="w-4 h-4" />, color: '#4F7CFF' },
            { label: 'Terminées', value: project.tasksDone, icon: <CheckSquare className="w-4 h-4" />, color: '#10b981' },
            { label: 'Membres', value: project.memberIds.length, icon: <Users className="w-4 h-4" />, color: project.color },
          ].map(stat => (
            <motion.div key={stat.label} variants={item} className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center mb-2" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
              <p className="text-xs text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-4 bg-white/[0.03] p-1 rounded-xl w-fit border border-white/[0.06]">
          {(['taches', 'membres'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-[#4F7CFF]/20 text-[#4F7CFF]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {tab === 'taches' ? 'Tâches' : 'Membres'}
            </button>
          ))}
        </div>

        {/* Tâches tab */}
        {activeTab === 'taches' && (
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
            {statusGroups.map(status => {
              const groupTasks = projectTasks.filter(t => t.status === status)
              if (groupTasks.length === 0) return null

              return (
                <div key={status}>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-white/60">{status}</h3>
                    <span className="text-xs text-white/30 bg-white/[0.06] px-2 py-0.5 rounded-full">{groupTasks.length}</span>
                  </div>
                  <div className="space-y-2">
                    {groupTasks.map(task => {
                      const assignee = members.find(m => m.id === task.assigneeId)
                      return (
                        <motion.div key={task.id} variants={item}>
                          <div className="bg-[#0F1115] border border-white/[0.06] rounded-xl px-4 py-3 flex items-center gap-3">
                            <PriorityBadge priority={task.priority} showDot showLabel={false} />
                            <span className="flex-1 text-sm text-white">{task.title}</span>
                            <span className="text-xs text-white/30 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {task.dueDate}
                            </span>
                            {assignee && (
                              <MemberAvatar memberId={assignee.id} initials={assignee.initials} size="sm" />
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}

        {/* Membres tab */}
        {activeTab === 'membres' && (
          <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projectMembers.map(member => (
              <motion.div key={member.id} variants={item}>
                <div className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-4 flex items-center gap-3">
                  <MemberAvatar memberId={member.id} initials={member.initials} size="lg" showStatus status={member.status} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{member.name}</p>
                    <p className="text-xs text-white/40">{member.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{member.tasksCount}</p>
                    <p className="text-xs text-white/30">tâches</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </AppShell>
  )
}
