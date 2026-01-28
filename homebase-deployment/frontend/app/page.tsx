// app/page.tsx
import Link from 'next/link'
import { Home, ArrowRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function HomePage() {
  const supabase = await createClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If user is logged in, redirect to dashboard
  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream p-4">
      <div className="w-full max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="rounded-3xl bg-sage-100 p-6">
            <Home className="h-16 w-16 text-sage-700" />
          </div>
        </div>

        <h1 className="text-5xl font-bold text-charcoal md:text-6xl">
          Welcome to HomeBase
        </h1>
        <p className="mt-4 text-xl text-charcoal-500">
          Your warm, minimalist household hub for couples
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="group flex items-center justify-center gap-2 rounded-2xl bg-sage-600 px-8 py-4 font-medium text-white shadow-soft transition-all hover:scale-105 hover:bg-sage-700 hover:shadow-soft-lg"
          >
            Get Started
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-sage-200 px-8 py-4 font-medium text-charcoal transition-all hover:border-sage-400 hover:shadow-soft"
          >
            Sign In
          </Link>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="text-4xl">🛒</div>
            <h3 className="mt-4 font-semibold text-charcoal">
              Shared Groceries
            </h3>
            <p className="mt-2 text-sm text-charcoal-500">
              Keep your shopping list synced in real-time
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="text-4xl">✓</div>
            <h3 className="mt-4 font-semibold text-charcoal">
              Household Tasks
            </h3>
            <p className="mt-2 text-sm text-charcoal-500">
              Manage chores and to-dos together
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="text-4xl">📅</div>
            <h3 className="mt-4 font-semibold text-charcoal">
              Shared Calendar
            </h3>
            <p className="mt-2 text-sm text-charcoal-500">
              Never miss important dates again
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
