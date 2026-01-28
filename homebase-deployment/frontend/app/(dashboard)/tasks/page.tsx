// app/(dashboard)/tasks/page.tsx
import { createClient } from '@/lib/supabase/server'
import TaskList from '@/components/tasks/TaskList'
import AddTaskForm from '@/components/tasks/AddTaskForm'
import { CheckSquare } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function TasksPage() {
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

  // Fetch all tasks for the household
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('household_id', profile?.household_id || '')
    .order('completed', { ascending: true })
    .order('priority', { ascending: false })
    .order('created_at', { ascending: true })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sage-100 p-3">
            <CheckSquare className="h-6 w-6 text-sage-700" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-charcoal">To-Do List</h1>
            <p className="text-sm text-charcoal-500">
              Keep track of household chores together
            </p>
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      <AddTaskForm householdId={profile?.household_id || ''} userId={user?.id || ''} />

      {/* Task List with Real-time Updates */}
      <TaskList initialTasks={tasks || []} householdId={profile?.household_id || ''} />
    </div>
  )
}
