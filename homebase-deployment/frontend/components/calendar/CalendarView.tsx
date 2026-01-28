// components/calendar/CalendarView.tsx
'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  format, 
  isSameMonth, 
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  isToday
} from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Database } from '@/types/database.types'
import AddEventModal from './AddEventModal'
import EventsList from './EventsList'

type Event = Database['public']['Tables']['events']['Row']

interface CalendarViewProps {
  initialEvents: Event[]
  householdId: string
  userId: string
}

export default function CalendarView({ initialEvents, householdId, userId }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [events, setEvents] = useState<Event[]>(initialEvents)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const supabase = createClient()

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('events-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'events',
          filter: `household_id=eq.${householdId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setEvents((current) => [...current, payload.new as Event])
          } else if (payload.eventType === 'UPDATE') {
            setEvents((current) =>
              current.map((item) =>
                item.id === payload.new.id ? (payload.new as Event) : item
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setEvents((current) =>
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

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  })

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => 
      isSameDay(new Date(event.start_time), day)
    )
  }

  const selectedDayEvents = selectedDate ? getEventsForDay(selectedDate) : []

  return (
    <div className="space-y-6">
      {/* Calendar Card */}
      <div className="rounded-3xl bg-white p-6 shadow-soft">
        {/* Month Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-charcoal">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              className="rounded-xl bg-sage-100 p-2 text-sage-700 transition-colors hover:bg-sage-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="rounded-xl bg-sage-100 px-4 py-2 text-sm font-medium text-sage-700 transition-colors hover:bg-sage-200"
            >
              Today
            </button>
            <button
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              className="rounded-xl bg-sage-100 p-2 text-sage-700 transition-colors hover:bg-sage-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Day of Week Headers */}
        <div className="mb-2 grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div
              key={day}
              className="py-2 text-center text-sm font-medium text-charcoal-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day) => {
            const dayEvents = getEventsForDay(day)
            const isCurrentMonth = isSameMonth(day, currentDate)
            const isSelected = selectedDate && isSameDay(day, selectedDate)
            const isTodayDate = isToday(day)

            return (
              <motion.button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative min-h-[80px] rounded-2xl border-2 p-2 transition-all ${
                  isSelected
                    ? 'border-sage-600 bg-sage-50 shadow-soft'
                    : isTodayDate
                    ? 'border-sage-400 bg-sage-50/50'
                    : 'border-transparent hover:border-sage-200 hover:bg-cream'
                } ${!isCurrentMonth ? 'opacity-40' : ''}`}
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`text-sm font-medium ${
                      isSelected
                        ? 'text-sage-700'
                        : isTodayDate
                        ? 'text-sage-600'
                        : 'text-charcoal'
                    }`}
                  >
                    {format(day, 'd')}
                  </span>
                  {dayEvents.length > 0 && (
                    <div className="mt-1 flex flex-wrap justify-center gap-1">
                      {dayEvents.slice(0, 3).map((event) => (
                        <div
                          key={event.id}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: event.color }}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-xs text-charcoal-400">
                          +{dayEvents.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Add Event Button */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="mt-6 w-full rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700"
        >
          Add Event
        </button>
      </div>

      {/* Selected Day's Events */}
      {selectedDate && (
        <AnimatePresence>
          <EventsList
            date={selectedDate}
            events={selectedDayEvents}
            onAddEvent={() => setIsAddModalOpen(true)}
          />
        </AnimatePresence>
      )}

      {/* Add Event Modal */}
      <AddEventModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        householdId={householdId}
        userId={userId}
        initialDate={selectedDate || new Date()}
      />
    </div>
  )
}
