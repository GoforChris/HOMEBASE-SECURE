// components/settings/ProfileSettings.tsx
'use client'

import { useState } from 'react'
import { User, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { Database } from '@/types/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']

interface ProfileSettingsProps {
  profile: Profile | null
}

export default function ProfileSettings({ profile }: ProfileSettingsProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    setIsLoading(true)
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <User className="h-5 w-5 text-sage-600" />
        <h3 className="font-semibold text-charcoal">Profile</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-charcoal-500">Name</label>
          <p className="mt-1 text-lg font-medium text-charcoal">
            {profile?.full_name || 'Not set'}
          </p>
        </div>

        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSignOut}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-charcoal-100 px-4 py-3 font-medium text-charcoal transition-colors hover:bg-charcoal-200 disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            {isLoading ? 'Signing out...' : 'Sign Out'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}
