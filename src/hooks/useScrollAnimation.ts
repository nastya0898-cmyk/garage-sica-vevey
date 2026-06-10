import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  trigger?: string | Element
  start?: string
  end?: string
  scrub?: boolean | number
  markers?: boolean
  once?: boolean
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const ref = useRef<HTMLElement>(null)

  const {
    from = { opacity: 0, y: 60 },
    to = { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
    start = 'top 80%',
    end = 'bottom 20%',
    scrub = false,
    markers = false,
    once = true,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.set(el, from)

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      scrub,
      markers,
      once,
      onEnter: () => {
        gsap.to(el, to)
      },
    })

    return () => st.kill()
  }, [from, to, start, end, scrub, markers, once])

  return ref
}

export function useParallax(speed = 0.5) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const tl = gsap.to(el, {
      yPercent: speed * 100 * -1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => { tl.kill() }
  }, [speed])

  return ref
}
