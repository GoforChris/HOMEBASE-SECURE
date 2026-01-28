// components/calendar/AddEventModal.tsx
'use client'

import { useState } from 'react'
import { X, Loader2, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'

interface AddEventModalProps {
  isOpen: boolean
  onClose: () => void
  householdId: string
  userId: string
  initialDate: Date
}

const eventTypes = [
  { value: 'appointment', label: 'Appointment', color: '#A7C7E7' }, // Sky Blue
  { value: 'chore', label: 'Chore', color: '#A8B897' }, // Olive
  { value: 'social', label: 'Social', color: '#D4A5A5' }, // Dusty Rose
  { value: 'reminder', label: 'Reminder', color: '#D4A58B' }, // Terracotta
  { value: 'other', label: 'Other', color: '#8B9D83' }, // Sage Green
]

export default function AddEventModal({
  isOpen,
  onClose,
  householdId,
  userId,
  initialDate,
}: AddEventModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [eventType, setEventType] = useState<string>('other')
  const [date, setDate] = useState(format(initialDate, 'yyyy-MM-dd'))
  const [time, setTime] = useState('12:00')
  const [allDay, setAllDay] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const selectedTypeColor = eventTypes.find((t) => t.value === eventType)?.color || '#8B9D83'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    setIsLoading(true)

    try {
      const startTime = allDay
        ? new Date(`${date}T00:00:00`)
        : new Date(`${date}T${time}:00`)

      const { error } = await supabase.from('events').insert({
        household_id: householdId,
        title: title.trim(),
        description: description.trim() || null,
        event_type: eventType as any,
        color: selectedTypeColor,
        start_time: startTime.toISOString(),
        all_day: allDay,
        created_by: userId,
      })

      if (!error) {
        setTitle('')
        setDescription('')
        setEventType('other')
        setDate(format(new Date(), 'yyyy-MM-dd'))
        setTime('12:00')
        setAllDay(false)
        onClose()
      }
    } catch (error) {
      console.error('Error adding event:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 shadow-soft-lg"
          >
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-charcoal">Add Event</h2>
              <button
                onClick={onClose}
                className="rounded-xl bg-charcoal-100 p-2 text-charcoal transition-colors hover:bg-charcoal-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal">
                  Event Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Doctor's Appointment"
                  autoFocus
                  required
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
                  placeholder="Add details..."
                  rows={2}
                  className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal">
                  Event Type
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {eventTypes.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setEventType(type.value)}
                      className={`rounded-2xl border-2 px-3 py-2 text-sm font-medium transition-all ${
                        eventType === type.value
                          ? 'border-charcoal shadow-soft'
                          : 'border-sage-200 hover:border-sage-400'
                      }`}
                      style={{
                        backgroundColor:
                          eventType === type.value ? type.color + '20' : 'transparent',
                        color: eventType === type.value ? type.color : undefined,
                      }}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal focus:border-sage-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal">
                    Time
                  </label>
                  <div className="relative mt-2">
                    <Clock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      disabled={allDay}
                      className="w-full rounded-2xl border-2 border-sage-200 bg-cream py-3 pl-12 pr-4 text-charcoal focus:border-sage-400 focus:outline-none disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={allDay}
                  onChange={(e) => setAllDay(e.target.checked)}
                  className="h-5 w-5 rounded-lg border-2 border-sage-300 text-sage-600 focus:ring-sage-400"
                />
                <span className="text-sm font-medium text-charcoal">
                  All-day event
                </span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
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
                  {isLoading ? 'Adding...' : 'Add Event'}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
