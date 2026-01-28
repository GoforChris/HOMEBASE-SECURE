// components/settings/ThemeCustomizer.tsx
'use client'

import { useState } from 'react'
import { Palette, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface ThemeCustomizerProps {
  currentAccent: string
}

const accentColors = [
  {
    name: 'Sage Green',
    value: '#8B9D83',
    description: 'Calm and natural',
  },
  {
    name: 'Dusty Rose',
    value: '#D4A5A5',
    description: 'Warm and romantic',
  },
  {
    name: 'Olive',
    value: '#A8B897',
    description: 'Earthy and grounded',
  },
  {
    name: 'Sky Blue',
    value: '#A7C7E7',
    description: 'Fresh and airy',
  },
  {
    name: 'Lavender',
    value: '#B8A5D4',
    description: 'Soft and dreamy',
  },
  {
    name: 'Terracotta',
    value: '#D4A58B',
    description: 'Rustic and cozy',
  },
]

export default function ThemeCustomizer({ currentAccent }: ThemeCustomizerProps) {
  const [selectedColor, setSelectedColor] = useState(currentAccent)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleColorChange = async (color: string) => {
    setSelectedColor(color)
    setIsLoading(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        // Update or insert user preferences
        const { error } = await supabase
          .from('user_preferences')
          .upsert(
            {
              user_id: user.id,
              accent_color: color,
            },
            {
              onConflict: 'user_id',
            }
          )

        if (!error) {
          // Refresh the page to apply the new color
          router.refresh()
        }
      }
    } catch (error) {
      console.error('Error updating theme:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft">
      <div className="mb-6 flex items-center gap-2">
        <Palette className="h-5 w-5 text-sage-600" />
        <h3 className="font-semibold text-charcoal">Theme Customizer</h3>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="mb-3 text-sm font-medium text-charcoal">
            Accent Color
          </h4>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {accentColors.map((color, index) => {
              const isSelected = selectedColor === color.value

              return (
                <motion.button
                  key={color.value}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleColorChange(color.value)}
                  disabled={isLoading}
                  className={`relative rounded-2xl border-2 p-4 text-left transition-all ${
                    isSelected
                      ? 'border-charcoal shadow-soft-lg'
                      : 'border-transparent hover:border-sage-200 hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="h-10 w-10 shrink-0 rounded-xl shadow-sm"
                      style={{ backgroundColor: color.value }}
                    />
                    <div className="flex-1">
                      <h5 className="font-medium text-charcoal">
                        {color.name}
                      </h5>
                      <p className="mt-0.5 text-xs text-charcoal-400">
                        {color.description}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-3 top-3 rounded-full bg-charcoal p-1"
                    >
                      <Check className="h-3 w-3 text-cream" />
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-cream p-4">
          <p className="text-sm text-charcoal-500">
            💡 Your accent color will be applied throughout the app for
            highlights, buttons, and interactive elements.
          </p>
        </div>
      </div>
    </div>
  )
}
