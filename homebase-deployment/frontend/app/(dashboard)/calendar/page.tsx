// app/(dashboard)/calendar/page.tsx
import { createClient } from '@/lib/supabase/server'
import CalendarView from '@/components/calendar/CalendarView'
import { Calendar } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function CalendarPage() {
  const supabase = await createClient()

  // Get user's household_id
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('household_id')
    .eq('id', user?.id || '')
    .single()

  // Fetch all events for the household
  const { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('household_id', profile?.household_id || '')
    .order('start_time', { ascending: true })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sage-100 p-3">
            <Calendar className="h-6 w-6 text-sage-700" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-charcoal">Calendar</h1>
            <p className="text-sm text-charcoal-500">
              Keep track of important dates together
            </p>
          </div>
        </div>
      </div>

      {/* Calendar Component */}
      <CalendarView 
        initialEvents={events || []} 
        householdId={profile?.household_id || ''} 
        userId={user?.id || ''}
      />
    </div>
  )
}
