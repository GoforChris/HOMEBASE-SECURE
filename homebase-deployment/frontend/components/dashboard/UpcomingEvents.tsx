// components/dashboard/UpcomingEvents.tsx
'use client'

import Link from 'next/link'
import { format, isToday, isTomorrow } from 'date-fns'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Database } from '@/types/database.types'

type Event = Database['public']['Tables']['events']['Row']

interface UpcomingEventsProps {
  events: Event[]
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
  const getDateLabel = (date: string) => {
    const eventDate = new Date(date)
    if (isToday(eventDate)) return 'Today'
    if (isTomorrow(eventDate)) return 'Tomorrow'
    return format(eventDate, 'MMM d')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl bg-white p-6 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-sage-600" />
          <h3 className="font-semibold text-charcoal">Upcoming Events</h3>
        </div>
        <Link
          href="/calendar"
          className="flex items-center gap-1 text-sm text-sage-600 hover:text-sage-700"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {events.length === 0 ? (
          <div className="py-8 text-center">
            <Calendar className="mx-auto h-12 w-12 text-sage-200" />
            <p className="mt-2 text-sm text-charcoal-400">
              No upcoming events
            </p>
            <Link
              href="/calendar"
              className="mt-2 inline-block text-sm text-sage-600 hover:text-sage-700"
            >
              Add your first event
            </Link>
          </div>
        ) : (
          events.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ x: 4 }}
              className="flex items-start gap-3 rounded-2xl bg-cream p-4 transition-all hover:shadow-soft"
            >
              <div
                className="mt-0.5 h-3 w-3 rounded-full"
                style={{ backgroundColor: event.color }}
              />
              <div className="flex-1">
                <h4 className="font-medium text-charcoal">{event.title}</h4>
                <div className="mt-1 flex items-center gap-2 text-sm text-charcoal-500">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{getDateLabel(event.start_time)}</span>
                  <span>•</span>
                  <span>
                    {format(new Date(event.start_time), 'h:mm a')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
