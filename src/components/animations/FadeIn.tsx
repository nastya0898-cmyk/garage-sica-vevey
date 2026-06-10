import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface FadeInProps {
  children: ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
  threshold?: number
}

export default function FadeIn({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 40,
  once = true,
  threshold = 0.1,
}: FadeInProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: threshold })

  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    none: { x: 0, y: 0 },
  }

  const initial = {
    opacity: 0,
    ...directionMap[direction],
  }

  const animate = isInView
    ? {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
      }
    : initial

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={initial}
      animate={animate}
    >
      {children}
    </motion.div>
  )
}
