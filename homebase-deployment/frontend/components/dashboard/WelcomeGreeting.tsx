// components/dashboard/WelcomeGreeting.tsx
'use client'

import { useEffect, useState } from 'react'
import { Sunrise, Sun, Sunset, Moon } from 'lucide-react'
import { motion } from 'framer-motion'

interface WelcomeGreetingProps {
  userName: string
}

export default function WelcomeGreeting({ userName }: WelcomeGreetingProps) {
  const [greeting, setGreeting] = useState('')
  const [icon, setIcon] = useState<'sunrise' | 'sun' | 'sunset' | 'moon'>('sun')

  useEffect(() => {
    const hour = new Date().getHours()

    if (hour >= 5 && hour < 12) {
      setGreeting('Good Morning')
      setIcon('sunrise')
    } else if (hour >= 12 && hour < 17) {
      setGreeting('Good Afternoon')
      setIcon('sun')
    } else if (hour >= 17 && hour < 21) {
      setGreeting('Good Evening')
      setIcon('sunset')
    } else {
      setGreeting('Good Night')
      setIcon('moon')
    }
  }, [])

  const icons = {
    sunrise: Sunrise,
    sun: Sun,
    sunset: Sunset,
    moon: Moon,
  }

  const Icon = icons[icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-gradient-to-br from-sage-100 to-sage-50 p-8 shadow-soft"
    >
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ rotate: -20, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
        >
          <Icon className="h-12 w-12 text-sage-600" />
        </motion.div>
        <div>
          <h1 className="text-3xl font-bold text-charcoal md:text-4xl">
            {greeting}, {userName}!
          </h1>
          <p className="mt-1 text-charcoal-500">
            Welcome back to your household hub
          </p>
        </div>
      </div>
    </motion.div>
  )
}
