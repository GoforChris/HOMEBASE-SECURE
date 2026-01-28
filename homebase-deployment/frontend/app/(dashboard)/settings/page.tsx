// app/(dashboard)/settings/page.tsx
import { createClient } from '@/lib/supabase/server'
import ThemeCustomizer from '@/components/settings/ThemeCustomizer'
import HouseholdInfo from '@/components/settings/HouseholdInfo'
import ProfileSettings from '@/components/settings/ProfileSettings'
import { getUserHousehold } from '@/lib/household'

export default async function SettingsPage() {
  const supabase = await createClient()

  // Get user profile
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id || '')
    .single()

  // Get user preferences
  const { data: preferences } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', user?.id || '')
    .single()

  // Get household info
  const household = await getUserHousehold()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-charcoal">Settings</h1>
        <p className="mt-1 text-charcoal-500">
          Customize your HomeBase experience
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Settings */}
        <ProfileSettings profile={profile} />

        {/* Household Info */}
        <HouseholdInfo household={household} />

        {/* Theme Customizer - Full Width */}
        <div className="md:col-span-2">
          <ThemeCustomizer currentAccent={preferences?.accent_color || '#8B9D83'} />
        </div>
      </div>
    </div>
  )
}
