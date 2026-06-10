import { useRef, ReactNode } from 'react'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  as?: 'button' | 'div' | 'a'
  href?: string
  onClick?: () => void
}

export default function MagneticButton({
  children,
  className,
  strength = 0.4,
  as: Tag = 'button',
  href,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const innerRef = useRef<HTMLSpanElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current || !innerRef.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.5,
      ease: 'power2.out',
    })

    gsap.to(innerRef.current, {
      x: x * strength * 0.5,
      y: y * strength * 0.5,
      duration: 0.5,
      ease: 'power2.out',
    })
  }

  const handleMouseLeave = () => {
    if (!ref.current || !innerRef.current) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.4)',
    })
    gsap.to(innerRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.4)',
    })
  }

  if (Tag === 'a') {
    return (
      <a
        href={href}
        className={cn('inline-block', className)}
        onMouseMove={handleMouseMove as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        onMouseLeave={handleMouseLeave}
      >
        <span ref={innerRef} className="inline-flex items-center">
          {children}
        </span>
      </a>
    )
  }

  return (
    <button
      ref={ref}
      className={cn('inline-block', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <span ref={innerRef} className="inline-flex items-center">
        {children}
      </span>
    </button>
  )
}
