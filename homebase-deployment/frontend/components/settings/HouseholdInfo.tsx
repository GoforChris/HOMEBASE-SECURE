// components/settings/HouseholdInfo.tsx
'use client'

import { useState } from 'react'
import { Home, Copy, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { HouseholdData } from '@/lib/household'

interface HouseholdInfoProps {
  household: HouseholdData | null
}

export default function HouseholdInfo({ household }: HouseholdInfoProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyInviteCode = () => {
    if (household?.invite_code) {
      navigator.clipboard.writeText(household.invite_code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!household) {
    return null
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <Home className="h-5 w-5 text-sage-600" />
        <h3 className="font-semibold text-charcoal">Household</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-charcoal-500">Name</label>
          <p className="mt-1 text-lg font-medium text-charcoal">
            {household.name}
          </p>
        </div>

        <div>
          <label className="text-sm text-charcoal-500">Invite Code</label>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex-1 rounded-2xl bg-cream p-4">
              <p className="text-center font-mono text-2xl font-bold tracking-wider text-charcoal">
                {household.invite_code}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyInviteCode}
              className="rounded-2xl bg-sage-100 p-4 text-sage-700 transition-colors hover:bg-sage-200"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Check className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    <Copy className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
          <p className="mt-2 text-xs text-charcoal-400">
            Share this code with your partner to join the household
          </p>
        </div>
      </div>
    </div>
  )
}
