// app/signup/page.tsx
import SignupForm from '@/components/auth/SignupForm'
import { Home } from 'lucide-react'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="rounded-2xl bg-sage-100 p-3">
              <Home className="h-8 w-8 text-sage-700" />
            </div>
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-charcoal">
            Get Started
          </h1>
          <p className="mt-2 text-charcoal-500">
            Create your household hub account
          </p>
        </div>

        <SignupForm />

        <p className="mt-6 text-center text-sm text-charcoal-500">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-medium text-sage-600 hover:text-sage-700"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
