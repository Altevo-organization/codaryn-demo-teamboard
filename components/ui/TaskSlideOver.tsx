'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, MessageSquare, Paperclip, CheckCircle2, Tag } from 'lucide-react'
import type { Task } from '@/lib/data'
import { members } from '@/lib/data'
import MemberAvatar from './MemberAvatar'
import PriorityBadge from './PriorityBadge'
import StatusBadge from './StatusBadge'

interface TaskSlideOverProps {
  task: Task | null
  onClose: () => void
}

export default function TaskSlideOver({ task, onClose }: TaskSlideOverProps) {
  const [marked, setMarked] = useState(false)

  const assignee = task ? members.find(m => m.id === task.assigneeId) : null

  return (
    <AnimatePresence>
      {task && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0F1115] border-l border-white/[0.06] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-6 border-b border-white/[0.06]">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-2">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
                <h2 className="text-lg font-semibold text-white leading-snug">{task.title}</h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.06] transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Project */}
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Projet</p>
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: task.projectColor + '20', color: task.projectColor }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: task.projectColor }} />
                  {task.projectName}
                </span>
              </div>

              {/* Assignee */}
              {assignee && (
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Assigné à</p>
                  <div className="flex items-center gap-3 bg-white/[0.03] rounded-xl px-3 py-2.5">
                    <MemberAvatar memberId={assignee.id} initials={assignee.initials} size="md" />
                    <div>
                      <p className="text-sm font-medium text-white">{assignee.name}</p>
                      <p className="text-xs text-white/40">{assignee.role}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Description</p>
                <p className="text-sm text-white/70 leading-relaxed">{task.description}</p>
              </div>

              {/* Due date */}
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Échéance</p>
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Calendar className="w-4 h-4 text-white/40" />
                  {task.dueDate}
                </div>
              </div>

              {/* Tags */}
              {task.tags.length > 0 && (
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map(tag => (
                      <span key={tag} className="inline-flex items-center gap-1 text-xs text-white/50 bg-white/[0.06] px-2.5 py-1 rounded-full">
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Meta */}
              <div className="flex items-center gap-4 text-white/40">
                <div className="flex items-center gap-1.5 text-sm">
                  <MessageSquare className="w-4 h-4" />
                  <span>{task.comments} commentaires</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <Paperclip className="w-4 h-4" />
                  <span>{task.attachments} fichiers</span>
                </div>
              </div>

              {/* Created */}
              <div>
                <p className="text-xs text-white/30">Créée le {task.createdAt}</p>
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 border-t border-white/[0.06]">
              {marked ? (
                <div className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500/20 text-green-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Tâche marquée comme terminée
                </div>
              ) : (
                <button
                  onClick={() => setMarked(true)}
                  className="w-full py-3 rounded-xl bg-[#4F7CFF] hover:bg-[#3d6af0] text-white font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Marquer comme terminé
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
