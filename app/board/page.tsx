'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Circle, ChevronDown } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import TaskCard from '@/components/ui/TaskCard'
import TaskSlideOver from '@/components/ui/TaskSlideOver'
import { tasks, projects, type Task, type TaskStatus } from '@/lib/data'

const columns: { status: TaskStatus; label: string; icon: React.ReactNode; color: string }[] = [
  { status: 'À faire', label: 'À faire', icon: <Circle className="w-3.5 h-3.5" />, color: 'text-white/40' },
  { status: 'En cours', label: 'En cours', icon: <Clock className="w-3.5 h-3.5" />, color: 'text-blue-400' },
  { status: 'Terminé', label: 'Terminé', icon: <CheckCircle2 className="w-3.5 h-3.5" />, color: 'text-green-400' },
]

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export default function BoardPage() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [filterProject, setFilterProject] = useState<string>('all')
  const [showFilter, setShowFilter] = useState(false)

  const filteredTasks = useMemo(() => {
    if (filterProject === 'all') return tasks
    return tasks.filter(t => t.projectId === filterProject)
  }, [filterProject])

  const totalTasks = filteredTasks.length
  const enCours = filteredTasks.filter(t => t.status === 'En cours').length
  const termines = filteredTasks.filter(t => t.status === 'Terminé').length

  const selectedProject = projects.find(p => p.id === filterProject)

  return (
    <AppShell>
      <div className="p-6">
        {/* Stats + Filter */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* Stat pills */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full text-xs text-white/60">
              <span className="font-semibold text-white">{totalTasks}</span> tâches au total
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-400/10 border border-blue-400/20 rounded-full text-xs text-blue-400">
              <span className="font-semibold">{enCours}</span> en cours
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-400/10 border border-green-400/20 rounded-full text-xs text-green-400">
              <span className="font-semibold">{termines}</span> terminées
            </div>
          </div>

          {/* Filter dropdown */}
          <div className="ml-auto relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full text-xs text-white/60 hover:border-white/[0.12] hover:text-white transition-colors"
            >
              {filterProject === 'all' ? (
                'Tous les projets'
              ) : (
                <span style={{ color: selectedProject?.color }}>{selectedProject?.name}</span>
              )}
              <ChevronDown className="w-3 h-3" />
            </button>
            {showFilter && (
              <div className="absolute right-0 top-full mt-1 bg-[#0F1115] border border-white/[0.08] rounded-xl overflow-hidden z-20 min-w-40 shadow-xl">
                <button
                  onClick={() => { setFilterProject('all'); setShowFilter(false) }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${filterProject === 'all' ? 'text-[#4F7CFF] bg-[#4F7CFF]/10' : 'text-white/60 hover:text-white hover:bg-white/[0.04]'}`}
                >
                  Tous les projets
                </button>
                {projects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => { setFilterProject(p.id); setShowFilter(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2 ${filterProject === p.id ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}`}
                  >
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                    <span className="text-white/70">{p.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Kanban board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {columns.map(col => {
            const colTasks = filteredTasks.filter(t => t.status === col.status)
            return (
              <div key={col.status} className="flex flex-col">
                {/* Column header */}
                <div className="flex items-center gap-2 mb-3 px-1">
                  <span className={col.color}>{col.icon}</span>
                  <span className="text-sm font-medium text-white/80">{col.label}</span>
                  <span className="ml-auto text-xs font-semibold text-white/40 bg-white/[0.06] px-2 py-0.5 rounded-full">
                    {colTasks.length}
                  </span>
                </div>

                {/* Column divider */}
                <div className={`h-0.5 mb-3 rounded-full opacity-30 ${
                  col.status === 'En cours' ? 'bg-blue-400' : col.status === 'Terminé' ? 'bg-green-400' : 'bg-white/20'
                }`} />

                {/* Cards */}
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate="show"
                  className="space-y-3 flex-1"
                >
                  {colTasks.map(task => (
                    <motion.div key={task.id} variants={item}>
                      <TaskCard task={task} onClick={setSelectedTask} />
                    </motion.div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="flex items-center justify-center py-10 text-xs text-white/20 border border-dashed border-white/[0.06] rounded-2xl">
                      Aucune tâche
                    </div>
                  )}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>

      <TaskSlideOver task={selectedTask} onClose={() => setSelectedTask(null)} />
    </AppShell>
  )
}
