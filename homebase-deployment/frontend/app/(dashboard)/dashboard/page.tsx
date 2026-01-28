// app/(dashboard)/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import WelcomeGreeting from '@/components/dashboard/WelcomeGreeting'
import UpcomingEvents from '@/components/dashboard/UpcomingEvents'
import GrocerySnapshot from '@/components/dashboard/GrocerySnapshot'
import QuickActions from '@/components/dashboard/QuickActions'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Get user profile
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, household_id')
    .eq('id', user?.id || '')
    .single()

  // Get next 2 upcoming events
  const { data: upcomingEvents } = await supabase
    .from('events')
    .select('*')
    .eq('household_id', profile?.household_id || '')
    .gte('start_time', new Date().toISOString())
    .order('start_time', { ascending: true })
    .limit(2)

  // Get first 3 unchecked grocery items
  const { data: groceries } = await supabase
    .from('groceries')
    .select('*')
    .eq('household_id', profile?.household_id || '')
    .eq('checked', false)
    .order('created_at', { ascending: true })
    .limit(3)

  // Get incomplete tasks count
  const { count: tasksCount } = await supabase
    .from('tasks')
    .select('*', { count: 'exact', head: true })
    .eq('household_id', profile?.household_id || '')
    .eq('completed', false)

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <WelcomeGreeting userName={profile?.full_name || 'there'} />

      {/* Quick Actions */}
      <QuickActions tasksCount={tasksCount || 0} />

      {/* Snapshot Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Upcoming Events */}
        <UpcomingEvents events={upcomingEvents || []} />

        {/* Grocery Preview */}
        <GrocerySnapshot groceries={groceries || []} />
      </div>
    </div>
  )
}
