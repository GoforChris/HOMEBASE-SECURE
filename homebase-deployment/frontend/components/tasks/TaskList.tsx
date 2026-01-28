// components/tasks/TaskList.tsx
'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Trash2, ClipboardList, AlertCircle, ArrowUp } from 'lucide-react'
import type { Database } from '@/types/database.types'

type Task = Database['public']['Tables']['tasks']['Row']

interface TaskListProps {
  initialTasks: Task[]
  householdId: string
}

const priorityConfig = {
  low: { color: 'text-blue-600', bg: 'bg-blue-50', icon: ArrowUp, rotation: 'rotate-180' },
  medium: { color: 'text-yellow-600', bg: 'bg-yellow-50', icon: AlertCircle, rotation: '' },
  high: { color: 'text-red-600', bg: 'bg-red-50', icon: ArrowUp, rotation: '' },
}

export default function TaskList({ initialTasks, householdId }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const supabase = createClient()

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('tasks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tasks',
          filter: `household_id=eq.${householdId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTasks((current) => [...current, payload.new as Task])
          } else if (payload.eventType === 'UPDATE') {
            setTasks((current) =>
              current.map((item) =>
                item.id === payload.new.id ? (payload.new as Task) : item
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setTasks((current) =>
              current.filter((item) => item.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [householdId, supabase])

  const handleToggleComplete = async (task: Task) => {
    await supabase
      .from('tasks')
      .update({ completed: !task.completed })
      .eq('id', task.id)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id)
  }

  const incompleteTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  if (tasks.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow-soft">
        <ClipboardList className="mx-auto h-16 w-16 text-sage-200" />
        <h3 className="mt-4 text-xl font-semibold text-charcoal">
          No tasks yet
        </h3>
        <p className="mt-2 text-charcoal-500">
          Add your first task to get started!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Incomplete Tasks */}
      {incompleteTasks.length > 0 && (
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-charcoal">To Do</h3>
            <span className="text-sm text-charcoal-400">
              {incompleteTasks.length} task{incompleteTasks.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="space-y-2">
            <AnimatePresence>
              {incompleteTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggleComplete}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-charcoal">Completed</h3>
            <span className="text-sm text-charcoal-400">
              {completedTasks.length} task{completedTasks.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="space-y-2">
            <AnimatePresence>
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggleComplete}
                  onDelete={handleDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  )
}

function TaskItem({
  task,
  onToggle,
  onDelete,
}: {
  task: Task
  onToggle: (task: Task) => void
  onDelete: (id: string) => void
}) {
  const config = priorityConfig[task.priority]
  const Icon = config.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="group rounded-2xl bg-cream p-4 transition-all hover:shadow-soft"
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task)}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all ${
            task.completed
              ? 'border-sage-600 bg-sage-600'
              : 'border-sage-300 hover:border-sage-400'
          }`}
        >
          {task.completed && <Check className="h-4 w-4 text-white" />}
        </button>

        <div className="flex-1">
          <div className="flex items-start gap-2">
            <h4
              className={`flex-1 font-medium transition-all ${
                task.completed
                  ? 'text-charcoal-400 line-through'
                  : 'text-charcoal'
              }`}
            >
              {task.title}
            </h4>
            {!task.completed && (
              <div
                className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${config.bg} ${config.color}`}
              >
                <Icon className={`h-3 w-3 ${config.rotation}`} />
                {task.priority}
              </div>
            )}
          </div>

          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.completed ? 'text-charcoal-300' : 'text-charcoal-500'
              }`}
            >
              {task.description}
            </p>
          )}
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="shrink-0 rounded-xl bg-red-50 p-2 text-red-600 opacity-0 transition-all hover:bg-red-100 group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  )
}
