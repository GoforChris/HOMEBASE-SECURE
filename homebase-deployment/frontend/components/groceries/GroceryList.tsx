// components/groceries/GroceryList.tsx
'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { Check, Trash2, Package } from 'lucide-react'
import type { Database } from '@/types/database.types'

type Grocery = Database['public']['Tables']['groceries']['Row']

interface GroceryListProps {
  initialGroceries: Grocery[]
  householdId: string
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

const categoryNames: Record<string, string> = {
  produce: 'Produce',
  dairy: 'Dairy',
  pantry: 'Pantry',
  meat: 'Meat',
  frozen: 'Frozen',
  bakery: 'Bakery',
  other: 'Other',
}

export default function GroceryList({ initialGroceries, householdId }: GroceryListProps) {
  const [groceries, setGroceries] = useState<Grocery[]>(initialGroceries)
  const supabase = createClient()

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('groceries-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'groceries',
          filter: `household_id=eq.${householdId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setGroceries((current) => [...current, payload.new as Grocery])
          } else if (payload.eventType === 'UPDATE') {
            setGroceries((current) =>
              current.map((item) =>
                item.id === payload.new.id ? (payload.new as Grocery) : item
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setGroceries((current) =>
              current.filter((item) => item.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [householdId, supabase])

  // Group groceries by category
  const groupedGroceries = groceries.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, Grocery[]>)

  // Sort categories
  const sortedCategories = Object.keys(groupedGroceries).sort((a, b) => {
    const order = ['produce', 'dairy', 'meat', 'frozen', 'bakery', 'pantry', 'other']
    return order.indexOf(a) - order.indexOf(b)
  })

  const handleToggleCheck = async (item: Grocery) => {
    await supabase
      .from('groceries')
      .update({ checked: !item.checked })
      .eq('id', item.id)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('groceries').delete().eq('id', id)
  }

  if (groceries.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-12 text-center shadow-soft">
        <Package className="mx-auto h-16 w-16 text-sage-200" />
        <h3 className="mt-4 text-xl font-semibold text-charcoal">
          Your grocery list is empty
        </h3>
        <p className="mt-2 text-charcoal-500">
          Add your first item to get started!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {sortedCategories.map((category) => {
        const items = groupedGroceries[category]
        const uncheckedItems = items.filter((item) => !item.checked)
        const checkedItems = items.filter((item) => item.checked)

        return (
          <div key={category} className="rounded-3xl bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl">{categoryEmojis[category]}</span>
              <h3 className="text-lg font-semibold text-charcoal">
                {categoryNames[category]}
              </h3>
              <span className="ml-auto text-sm text-charcoal-400">
                {uncheckedItems.length} item{uncheckedItems.length !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="space-y-2">
              {/* Unchecked items first */}
              <AnimatePresence>
                {uncheckedItems.map((item) => (
                  <GroceryItem
                    key={item.id}
                    item={item}
                    onToggle={handleToggleCheck}
                    onDelete={handleDelete}
                  />
                ))}
              </AnimatePresence>

              {/* Checked items */}
              {checkedItems.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-sage-100 pt-4">
                  <AnimatePresence>
                    {checkedItems.map((item) => (
                      <GroceryItem
                        key={item.id}
                        item={item}
                        onToggle={handleToggleCheck}
                        onDelete={handleDelete}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function GroceryItem({
  item,
  onToggle,
  onDelete,
}: {
  item: Grocery
  onToggle: (item: Grocery) => void
  onDelete: (id: string) => void
}) {
  const x = useMotionValue(0)
  const background = useTransform(
    x,
    [-100, 0],
    ['rgb(239, 68, 68)', 'rgb(255, 255, 255)']
  )
  const opacity = useTransform(x, [-100, -50, 0], [1, 0.5, 0])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="relative overflow-hidden rounded-2xl"
      style={{ background }}
    >
      {/* Delete icon that appears when swiping */}
      <motion.div
        className="absolute right-6 top-1/2 -translate-y-1/2"
        style={{ opacity }}
      >
        <Trash2 className="h-5 w-5 text-white" />
      </motion.div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -100, right: 0 }}
        dragElastic={0.1}
        onDragEnd={(_, info) => {
          if (info.offset.x < -80) {
            onDelete(item.id)
          }
        }}
        style={{ x }}
        className="relative flex cursor-grab items-center gap-3 bg-cream p-4 active:cursor-grabbing"
      >
        <button
          onClick={() => onToggle(item)}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all ${
            item.checked
              ? 'border-sage-600 bg-sage-600'
              : 'border-sage-300 hover:border-sage-400'
          }`}
        >
          {item.checked && <Check className="h-4 w-4 text-white" />}
        </button>

        <div className="flex-1">
          <h4
            className={`font-medium transition-all ${
              item.checked
                ? 'text-charcoal-400 line-through'
                : 'text-charcoal'
            }`}
          >
            {item.item_name}
          </h4>
          {item.quantity && (
            <p className="text-sm text-charcoal-400">{item.quantity}</p>
          )}
        </div>

        {/* Desktop delete button */}
        <button
          onClick={() => onDelete(item.id)}
          className="hidden shrink-0 rounded-xl bg-red-50 p-2 text-red-600 transition-colors hover:bg-red-100 md:block"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.div>
  )
}
