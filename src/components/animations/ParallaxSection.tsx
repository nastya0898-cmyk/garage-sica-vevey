import { useRef, ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { UseScrollOptions } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ParallaxSectionProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: 'up' | 'down'
}

export default function ParallaxSection({
  children,
  className,
  speed = 0.3,
  direction = 'up',
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  const scrollOptions: UseScrollOptions = {
    target: ref,
    offset: ['start end', 'end start'],
  }

  const { scrollYProgress } = useScroll(scrollOptions)

  const distance = speed * 150
  const yRange = direction === 'up' ? [distance, -distance] : [-distance, distance]
  const y = useTransform(scrollYProgress, [0, 1], yRange)

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  )
}
