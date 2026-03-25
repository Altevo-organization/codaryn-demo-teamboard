'use client'

import { MessageSquare, Paperclip, Calendar } from 'lucide-react'
import type { Task } from '@/lib/data'
import { members } from '@/lib/data'
import MemberAvatar from './MemberAvatar'
import PriorityBadge from './PriorityBadge'

interface TaskCardProps {
  task: Task
  onClick: (task: Task) => void
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const assignee = members.find(m => m.id === task.assigneeId)

  return (
    <div
      onClick={() => onClick(task)}
      className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-4 cursor-pointer hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-200 group"
    >
      {/* Priority + Project tag */}
      <div className="flex items-center justify-between mb-3">
        <PriorityBadge priority={task.priority} showDot={true} showLabel={false} />
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
          style={{ backgroundColor: task.projectColor + '20', color: task.projectColor }}
        >
          {task.projectName}
        </span>
      </div>

      {/* Title */}
      <p className="text-sm font-semibold text-white leading-snug mb-3 group-hover:text-white/90">
        {task.title}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-white/40">
          {task.comments > 0 && (
            <span className="flex items-center gap-1 text-xs">
              <MessageSquare className="w-3 h-3" />
              {task.comments}
            </span>
          )}
          {task.attachments > 0 && (
            <span className="flex items-center gap-1 text-xs">
              <Paperclip className="w-3 h-3" />
              {task.attachments}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs">
            <Calendar className="w-3 h-3" />
            {task.dueDate}
          </span>
        </div>
        {assignee && (
          <MemberAvatar memberId={assignee.id} initials={assignee.initials} size="sm" />
        )}
      </div>
    </div>
  )
}
