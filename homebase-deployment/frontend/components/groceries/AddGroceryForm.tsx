// components/groceries/AddGroceryForm.tsx
'use client'

import { useState } from 'react'
import { Plus, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'

interface AddGroceryFormProps {
  householdId: string
  userId: string
}

const categories = [
  { value: 'produce', label: '🥬 Produce', emoji: '🥬' },
  { value: 'dairy', label: '🥛 Dairy', emoji: '🥛' },
  { value: 'pantry', label: '🥫 Pantry', emoji: '🥫' },
  { value: 'meat', label: '🥩 Meat', emoji: '🥩' },
  { value: 'frozen', label: '🧊 Frozen', emoji: '🧊' },
  { value: 'bakery', label: '🍞 Bakery', emoji: '🍞' },
  { value: 'other', label: '🛒 Other', emoji: '🛒' },
]

export default function AddGroceryForm({ householdId, userId }: AddGroceryFormProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [category, setCategory] = useState<string>('other')
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!itemName.trim()) return

    setIsLoading(true)

    try {
      const { error } = await supabase.from('groceries').insert({
        household_id: householdId,
        item_name: itemName.trim(),
        quantity: quantity.trim() || null,
        category: category as any,
        added_by: userId,
      })

      if (!error) {
        setItemName('')
        setQuantity('')
        setCategory('other')
        setIsExpanded(false)
      }
    } catch (error) {
      console.error('Error adding grocery:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sage-100 px-4 py-3 font-medium text-sage-700 transition-all hover:bg-sage-200"
          >
            <Plus className="h-5 w-5" />
            Add Item
          </motion.button>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-charcoal">
                Item Name
              </label>
              <input
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="e.g., Bananas"
                autoFocus
                required
                maxLength={100}
                className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal">
                Quantity (optional)
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 2 lbs"
                maxLength={50}
                className="mt-2 w-full rounded-2xl border-2 border-sage-200 bg-cream px-4 py-3 text-charcoal placeholder-charcoal-400 focus:border-sage-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal">
                Category
              </label>
              <div className="mt-2 grid grid-cols-4 gap-2 md:grid-cols-7">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setCategory(cat.value)}
                    className={`rounded-2xl border-2 px-3 py-2 text-center text-2xl transition-all ${
                      category === cat.value
                        ? 'border-sage-600 bg-sage-50'
                        : 'border-sage-200 hover:border-sage-400'
                    }`}
                  >
                    {cat.emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false)
                  setItemName('')
                  setQuantity('')
                  setCategory('other')
                }}
                className="flex-1 rounded-2xl bg-charcoal-100 px-4 py-3 font-medium text-charcoal transition-colors hover:bg-charcoal-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading || !itemName.trim()}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sage-600 px-4 py-3 font-medium text-white transition-colors hover:bg-sage-700 disabled:opacity-50"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {isLoading ? 'Adding...' : 'Add Item'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
