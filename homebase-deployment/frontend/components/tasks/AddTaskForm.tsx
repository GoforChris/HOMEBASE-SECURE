// components/tasks/AddTaskForm.tsx
'use client'

import { useState } from 'react'
import { Plus, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'

interface AddTaskFormProps {
  householdId: string
  userId: string
}

const priorities = [
  { value: 'low', label: 'Low', color: 'bg-blue-100 text-blue-700' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'high', label: 'High', color: 'bg-red-100 text-red-700' },
]

export default function AddTaskForm({ householdId, userId }: AddTaskFormProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    setIsLoading(true)

    try {
      const { error } = await supabase.from('tasks').insert({
        household_id: householdId,
        title: title.trim(),
        description: description.trim() || null,
        priority,
        created_by: userId,
      })

      if (!error) {
        setTitle('')
        setDescription('')
        setPriority('medium')
        setIsExpanded(false)
      }
    } catch (error) {
      console.error('Error adding task:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sage-100 px-4 py-3 font-medium text-sage-700 transition-all hover:bg-sage-200"
          >
            <Plus className="h-5 w-5" />
            Add Task
          </motion.button>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-charcoal">
                Task Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Clean the kitchen"
                autoFocus
                required
                maxLength={200}
                className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal">
                Description (optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add any details..."
                rows={2}
                maxLength={500}
                className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal">
                Priority
              </label>
              <div className="mt-2 flex gap-2">
                {priorities.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value as any)}
                    className={`flex-1 rounded-2xl border-2 px-4 py-2 text-sm font-medium transition-all ${
                      priority === p.value
                        ? 'border-charcoal ' + p.color
                        : 'border-sage-200 text-charcoal-500 hover:border-sage-400'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false)
                  setTitle('')
                  setDescription('')
                  setPriority('medium')
                }}
                className="flex-1 rounded-2xl bg-charcoal-100 px-4 py-3 font-medium text-charcoal transition-colors hover:bg-charcoal-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || !title.trim()}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700 disabled:opacity-50"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {isLoading ? 'Adding...' : 'Add Task'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
