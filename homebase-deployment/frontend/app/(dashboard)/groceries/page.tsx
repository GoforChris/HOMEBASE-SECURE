// app/(dashboard)/groceries/page.tsx
import { createClient } from '@/lib/supabase/server'
import GroceryList from '@/components/groceries/GroceryList'
import AddGroceryForm from '@/components/groceries/AddGroceryForm'
import { ShoppingCart } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function GroceriesPage() {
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

  // Fetch all groceries for the household
  const { data: groceries } = await supabase
    .from('groceries')
    .select('*')
    .eq('household_id', profile?.household_id || '')
    .order('checked', { ascending: true })
    .order('created_at', { ascending: true })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-sage-100 p-3">
            <ShoppingCart className="h-6 w-6 text-sage-700" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-charcoal">Grocery List</h1>
            <p className="text-sm text-charcoal-500">
              Synced with your household in real-time
            </p>
          </div>
        </div>
      </div>

      {/* Add Grocery Form */}
      <AddGroceryForm householdId={profile?.household_id || ''} userId={user?.id || ''} />

      {/* Grocery List with Real-time Updates */}
      <GroceryList initialGroceries={groceries || []} householdId={profile?.household_id || ''} />
    </div>
  )
}
