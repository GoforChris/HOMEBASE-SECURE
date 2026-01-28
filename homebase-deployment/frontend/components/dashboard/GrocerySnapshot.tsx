// components/dashboard/GrocerySnapshot.tsx
'use client'

import Link from 'next/link'
import { ShoppingCart, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Database } from '@/types/database.types'

type Grocery = Database['public']['Tables']['groceries']['Row']

interface GrocerySnapshotProps {
  groceries: Grocery[]
}

const categoryEmojis: Record<string, string> = {
  produce: '🥬',
  dairy: '🥛',
  pantry: '🥫',
  meat: '🥩',
  frozen: '🧊',
  bakery: '🍞',
  other: '🛒',
}

export default function GrocerySnapshot({ groceries }: GrocerySnapshotProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-3xl bg-white p-6 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-sage-600" />
          <h3 className="font-semibold text-charcoal">Grocery List</h3>
        </div>
        <Link
          href="/groceries"
          className="flex items-center gap-1 text-sm text-sage-600 hover:text-sage-700"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {groceries.length === 0 ? (
          <div className="py-8 text-center">
            <ShoppingCart className="mx-auto h-12 w-12 text-sage-200" />
            <p className="mt-2 text-sm text-charcoal-400">
              Your grocery list is empty
            </p>
            <Link
              href="/groceries"
              className="mt-2 inline-block text-sm text-sage-600 hover:text-sage-700"
            >
              Add your first item
            </Link>
          </div>
        ) : (
          <>
            {groceries.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 rounded-2xl bg-cream p-4 transition-all hover:shadow-soft"
              >
                <span className="text-2xl">
                  {categoryEmojis[item.category] || categoryEmojis.other}
                </span>
                <div className="flex-1">
                  <h4 className="font-medium text-charcoal">
                    {item.item_name}
                  </h4>
                  {item.quantity && (
                    <p className="text-sm text-charcoal-500">{item.quantity}</p>
                  )}
                </div>
              </motion.div>
            ))}
            {groceries.length >= 3 && (
              <Link
                href="/groceries"
                className="block rounded-2xl bg-sage-50 p-4 text-center text-sm font-medium text-sage-600 transition-all hover:bg-sage-100"
              >
                + More items
              </Link>
            )}
          </>
        )}
      </div>
    </motion.div>
  )
}
