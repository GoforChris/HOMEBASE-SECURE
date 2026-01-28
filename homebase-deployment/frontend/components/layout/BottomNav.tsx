// components/layout/BottomNav.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingCart, CheckSquare, Calendar, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const navItems = [
  {
    name: 'Home',
    href: '/dashboard',
    icon: Home,
  },
  {
    name: 'Groceries',
    href: '/groceries',
    icon: ShoppingCart,
  },
  {
    name: 'Tasks',
    href: '/tasks',
    icon: CheckSquare,
  },
  {
    name: 'Calendar',
    href: '/calendar',
    icon: Calendar,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-sage-200 bg-cream/95 backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative flex flex-1 flex-col items-center justify-center py-3 transition-colors"
              >
                <div className="relative">
                  <Icon
                    className={cn(
                      'h-6 w-6 transition-colors',
                      isActive ? 'text-sage-600' : 'text-charcoal-400'
                    )}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sage-600"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    'mt-1 text-xs font-medium transition-colors',
                    isActive ? 'text-sage-600' : 'text-charcoal-400'
                  )}
                >
                  {item.name}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar Navigation */}
      <nav className="fixed left-0 top-0 hidden h-screen w-64 border-r border-sage-200 bg-cream md:block">
        <div className="flex h-full flex-col px-4 py-8">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-charcoal">
              🏠 HomeBase
            </h1>
            <p className="mt-1 text-sm text-charcoal-400">Your household hub</p>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 transition-all',
                    isActive
                      ? 'bg-sage-100 text-sage-700 shadow-soft'
                      : 'text-charcoal-500 hover:bg-sage-50'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="desktopActiveIndicator"
                      className="ml-auto h-2 w-2 rounded-full bg-sage-600"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Desktop content offset */}
      <div className="hidden md:block md:pl-64" />
    </>
  )
}
