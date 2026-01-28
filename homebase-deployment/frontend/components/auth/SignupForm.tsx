// components/auth/SignupForm.tsx
'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Loader2 } from 'lucide-react'

export default function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Sign up the user
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      })

      if (signUpError) {
        setError(signUpError.message)
        return
      }

      // Create profile
      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            full_name: fullName,
          })

        if (profileError) {
          console.error('Profile creation error:', profileError)
        }

        // Create default user preferences
        await supabase.from('user_preferences').insert({
          user_id: data.user.id,
        })

        router.push('/onboarding')
        router.refresh()
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-white p-8 shadow-soft-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-charcoal"
          >
            Full Name
          </label>
          <div className="relative mt-2">
            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              maxLength={100}
              className="w-full rounded-2xl border-2 border-sage-200 bg-cream py-3 pl-12 pr-4 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              placeholder="John Doe"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal"
          >
            Email
          </label>
          <div className="relative mt-2">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-2xl border-2 border-sage-200 bg-cream py-3 pl-12 pr-4 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-charcoal"
          >
            Password
          </label>
          <div className="relative mt-2">
            <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              maxLength={128}
              className="w-full rounded-2xl border-2 border-sage-200 bg-cream py-3 pl-12 pr-4 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          <p className="mt-1 text-xs text-charcoal-400">
            Must be at least 8 characters
          </p>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700 disabled:opacity-50"
        >
          {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
          {isLoading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
    </motion.div>
  )
}
