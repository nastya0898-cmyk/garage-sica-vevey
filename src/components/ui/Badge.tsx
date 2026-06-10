import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'accent' | 'outline'
  className?: string
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-surface text-neutral-muted border border-border',
    accent: 'bg-accent/10 text-accent border border-accent/30',
    outline: 'border border-border-light text-white',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-body font-semibold tracking-widest uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
