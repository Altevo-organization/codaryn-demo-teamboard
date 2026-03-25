'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, CheckSquare } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import ProgressBar from '@/components/ui/ProgressBar'
import StatusBadge from '@/components/ui/StatusBadge'
import MemberAvatar from '@/components/ui/MemberAvatar'
import { projects, members } from '@/lib/data'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function ProjetsPage() {
  return (
    <AppShell>
      <div className="p-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {projects.map(project => {
            const projectMembers = members.filter(m => project.memberIds.includes(m.id))

            return (
              <motion.div key={project.id} variants={item}>
                <Link href={`/projets/${project.id}`} className="block group">
                  <div className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.12] hover:bg-white/[0.02] transition-all duration-200">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: project.color }}
                        />
                        <h3 className="text-base font-semibold text-white group-hover:text-white/90">{project.name}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={project.status} />
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/50 mb-4 line-clamp-2 leading-relaxed">{project.description}</p>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-white/40">Progression</span>
                        <span className="text-xs font-semibold" style={{ color: project.color }}>{project.progress}%</span>
                      </div>
                      <ProgressBar value={project.progress} color={project.color} height="md" />
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      {/* Members */}
                      <div className="flex -space-x-2">
                        {projectMembers.slice(0, 4).map(member => (
                          <MemberAvatar key={member.id} memberId={member.id} initials={member.initials} size="sm" />
                        ))}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-white/40">
                        <span className="flex items-center gap-1">
                          <CheckSquare className="w-3.5 h-3.5" />
                          {project.tasksDone}/{project.tasksTotal}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {project.dueDate}
                        </span>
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
