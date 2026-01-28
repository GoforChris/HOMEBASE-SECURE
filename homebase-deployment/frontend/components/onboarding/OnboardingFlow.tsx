// components/onboarding/OnboardingFlow.tsx
'use client'

import { useState } from 'react'
import { Home, Users, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createHouseholdClient, joinHouseholdClient } from '@/lib/household'
import { useRouter } from 'next/navigation'

interface OnboardingFlowProps {
  userId: string
}

export default function OnboardingFlow({ userId }: OnboardingFlowProps) {
  const [step, setStep] = useState<'choice' | 'create' | 'join'>('choice')
  const [householdName, setHouseholdName] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleCreateHousehold = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const household = await createHouseholdClient(householdName)
      if (household) {
        router.push('/dashboard')
      } else {
        setError('Failed to create household. Please try again.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleJoinHousehold = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const household = await joinHouseholdClient(inviteCode)
      if (household) {
        router.push('/dashboard')
      } else {
        setError('Invalid invite code. Please check and try again.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <div className="rounded-3xl bg-white p-8 shadow-soft-lg">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-charcoal">
            Welcome to HomeBase! 🏠
          </h1>
          <p className="mt-2 text-charcoal-500">
            Let's set up your household
          </p>
        </div>

        <AnimatePresence mode="wait">
          {step === 'choice' && (
            <motion.div
              key="choice"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <button
                onClick={() => setStep('create')}
                className="group w-full rounded-2xl border-2 border-sage-200 p-6 text-left transition-all hover:border-sage-400 hover:shadow-soft"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-sage-100 p-3">
                    <Home className="h-6 w-6 text-sage-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-charcoal">
                      Create a Household
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-500">
                      Start fresh and invite your partner later
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-sage-400 transition-transform group-hover:translate-x-1" />
                </div>
              </button>

              <button
                onClick={() => setStep('join')}
                className="group w-full rounded-2xl border-2 border-sage-200 p-6 text-left transition-all hover:border-sage-400 hover:shadow-soft"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-sage-100 p-3">
                    <Users className="h-6 w-6 text-sage-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-charcoal">
                      Join a Household
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-500">
                      Use an invite code from your partner
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-sage-400 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            </motion.div>
          )}

          {step === 'create' && (
            <motion.form
              key="create"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleCreateHousehold}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-charcoal">
                  Household Name
                </label>
                <input
                  type="text"
                  value={householdName}
                  onChange={(e) => setHouseholdName(e.target.value)}
                  placeholder="e.g., The Smiths"
                  required
                  className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('choice')}
                  className="flex-1 rounded-2xl bg-charcoal-100 px-4 py-3 font-medium text-charcoal transition-colors hover:bg-charcoal-200"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !householdName}
                  className="flex-1 rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700 disabled:opacity-50"
                >
                  {isLoading ? 'Creating...' : 'Create Household'}
                </button>
              </div>
            </motion.form>
          )}

          {step === 'join' && (
            <motion.form
              key="join"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleJoinHousehold}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-charcoal">
                  Invite Code
                </label>
                <input
                  type="text"
                  value={inviteCode}
                  onChange={(e) =>
                    setInviteCode(e.target.value.toUpperCase())
                  }
                  placeholder="ABC123"
                  maxLength={6}
                  required
                  className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-center font-mono text-2xl font-bold uppercase tracking-wider text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
                />
                <p className="mt-2 text-xs text-charcoal-400">
                  Ask your partner for their 6-character invite code
                </p>
              </div>

              {error && (
                <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('choice')}
                  className="flex-1 rounded-2xl bg-charcoal-100 px-4 py-3 font-medium text-charcoal transition-colors hover:bg-charcoal-200"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading || inviteCode.length !== 6}
                  className="flex-1 rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700 disabled:opacity-50"
                >
                  {isLoading ? 'Joining...' : 'Join Household'}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
