// components/calendar/EventsList.tsx
'use client'

import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { Clock, Trash2, Calendar, Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/types/database.types'

type Event = Database['public']['Tables']['events']['Row']

interface EventsListProps {
  date: Date
  events: Event[]
  onAddEvent: () => void
}

const eventTypeLabels: Record<string, string> = {
  appointment: 'Appointment',
  chore: 'Chore',
  social: 'Social',
  reminder: 'Reminder',
  other: 'Other',
}

export default function EventsList({ date, events, onAddEvent }: EventsListProps) {
  const supabase = createClient()

  const handleDelete = async (id: string) => {
    await supabase.from('events').delete().eq('id', id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="rounded-3xl bg-white p-6 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-sage-600" />
          <h3 className="text-lg font-semibold text-charcoal">
            {format(date, 'EEEE, MMMM d')}
          </h3>
        </div>
        <button
          onClick={onAddEvent}
          className="rounded-xl bg-sage-100 p-2 text-sage-700 transition-colors hover:bg-sage-200"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {events.length === 0 ? (
        <div className="py-8 text-center">
          <Calendar className="mx-auto h-12 w-12 text-sage-200" />
          <p className="mt-2 text-sm text-charcoal-500">
            No events scheduled for this day
          </p>
          <button
            onClick={onAddEvent}
            className="mt-3 text-sm font-medium text-sage-600 hover:text-sage-700"
          >
            Add an event
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {events
            .sort((a, b) => 
              new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
            )
            .map((event) => (
              <EventItem key={event.id} event={event} onDelete={handleDelete} />
            ))}
        </div>
      )}
    </motion.div>
  )
}

function EventItem({
  event,
  onDelete,
}: {
  event: Event
  onDelete: (id: string) => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="group flex items-start gap-3 rounded-2xl bg-cream p-4 transition-all hover:shadow-soft"
    >
      <div
        className="mt-0.5 h-3 w-3 shrink-0 rounded-full"
        style={{ backgroundColor: event.color }}
      />

      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h4 className="font-medium text-charcoal">{event.title}</h4>
            {event.description && (
              <p className="mt-1 text-sm text-charcoal-500">
                {event.description}
              </p>
            )}
          </div>

          <span
            className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium"
            style={{
              backgroundColor: event.color + '20',
              color: event.color,
            }}
          >
            {eventTypeLabels[event.event_type] || 'Other'}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-4 text-sm text-charcoal-500">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {event.all_day ? (
              <span>All day</span>
            ) : (
              <span>{format(new Date(event.start_time), 'h:mm a')}</span>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => onDelete(event.id)}
        className="shrink-0 rounded-xl bg-red-50 p-2 text-red-600 opacity-0 transition-all hover:bg-red-100 group-hover:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </motion.div>
  )
}
