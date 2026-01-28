// components/dashboard/QuickActions.tsx
'use client'

import Link from 'next/link'
import { ShoppingCart, CheckSquare, Calendar, Plus } from 'lucide-react'
import { motion } from 'framer-motion'

interface QuickActionsProps {
  tasksCount: number
}

const quickActions = [
  {
    name: 'Add Grocery',
    href: '/groceries',
    icon: ShoppingCart,
    color: 'from-sage-100 to-sage-50',
    textColor: 'text-sage-700',
  },
  {
    name: 'New Task',
    href: '/tasks',
    icon: CheckSquare,
    color: 'from-olive-light to-olive-light/50',
    textColor: 'text-olive-dark',
  },
  {
    name: 'Add Event',
    href: '/calendar',
    icon: Calendar,
    color: 'from-skyBlue-light to-skyBlue-light/50',
    textColor: 'text-skyBlue-dark',
  },
]

export default function QuickActions({ tasksCount }: QuickActionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-charcoal">Quick Actions</h2>
        {tasksCount > 0 && (
          <Link
            href="/tasks"
            className="text-sm text-sage-600 hover:text-sage-700"
          >
            {tasksCount} task{tasksCount !== 1 ? 's' : ''} pending
          </Link>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon

          return (
            <motion.div
              key={action.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: index * 0.1,
                type: 'spring',
                stiffness: 200,
                damping: 20,
              }}
            >
              <Link
                href={action.href}
                className={`group relative block overflow-hidden rounded-3xl bg-gradient-to-br ${action.color} p-6 shadow-soft transition-all hover:scale-105 hover:shadow-soft-lg`}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div
                    className={`rounded-2xl bg-white/50 p-3 transition-all group-hover:bg-white/80`}
                  >
                    <Icon className={`h-6 w-6 ${action.textColor}`} />
                  </div>
                  <span
                    className={`text-center text-sm font-medium ${action.textColor}`}
                  >
                    {action.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
