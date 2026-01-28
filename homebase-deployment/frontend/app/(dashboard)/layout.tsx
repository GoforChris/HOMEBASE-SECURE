// app/(dashboard)/layout.tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BottomNav from '@/components/layout/BottomNav'
import { getUserHousehold } from '@/lib/household'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Check if user has a household
  const household = await getUserHousehold()
  
  if (!household) {
    redirect('/onboarding')
  }

  return (
    <div className="min-h-screen bg-cream pb-20 md:pb-0">
      {/* Main content area */}
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        {children}
      </main>

      {/* Bottom Navigation - Mobile */}
      <BottomNav />
    </div>
  )
}
