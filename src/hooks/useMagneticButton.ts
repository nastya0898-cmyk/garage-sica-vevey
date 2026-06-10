import { useRef, useCallback } from 'react'
import { gsap } from 'gsap'

interface MagneticOptions {
  strength?: number
  ease?: string
  duration?: number
}

export function useMagneticButton<T extends HTMLElement = HTMLButtonElement>(
  options: MagneticOptions = {}
) {
  const { strength = 0.35, ease = 'power2.out', duration = 0.5 } = options
  const ref = useRef<T>(null)

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(ref.current, {
        x: x * strength,
        y: y * strength,
        duration,
        ease,
      })
    },
    [strength, ease, duration]
  )

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: duration * 1.5,
      ease: 'elastic.out(1, 0.5)',
    })
  }, [duration])

  return { ref, onMouseMove, onMouseLeave }
}
