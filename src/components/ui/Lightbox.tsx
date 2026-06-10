import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LightboxItem {
  id: string
  title: string
  description?: string
}

interface LightboxProps {
  items: LightboxItem[]
  currentIndex: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const isOpen = currentIndex !== null
  const current = currentIndex !== null ? items[currentIndex] : null

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [isOpen, onClose, onPrev, onNext]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative max-w-4xl w-full mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Placeholder for gallery images */}
            <div className="aspect-video bg-surface border border-border flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-accent/10 border border-accent/30 flex items-center justify-center">
                  <span className="text-accent text-3xl font-display font-bold">
                    {current.title[0]}
                  </span>
                </div>
                <p className="text-white font-display text-2xl font-bold">{current.title}</p>
                {current.description && (
                  <p className="text-neutral-muted text-sm mt-2">{current.description}</p>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-white font-display font-bold text-xl">{current.title}</p>
                {current.description && (
                  <p className="text-neutral-muted text-sm">{current.description}</p>
                )}
              </div>
              {currentIndex !== null && (
                <p className="text-neutral-subtle text-sm">
                  {currentIndex + 1} / {items.length}
                </p>
              )}
            </div>
          </motion.div>

          {/* Controls */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose() }}
            className="absolute top-6 right-6 p-2 text-neutral-muted hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            className={cn(
              'absolute left-4 top-1/2 -translate-y-1/2 p-3 text-neutral-muted hover:text-white transition-colors',
              'bg-black/40 hover:bg-black/80 backdrop-blur-sm'
            )}
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onNext() }}
            className={cn(
              'absolute right-4 top-1/2 -translate-y-1/2 p-3 text-neutral-muted hover:text-white transition-colors',
              'bg-black/40 hover:bg-black/80 backdrop-blur-sm'
            )}
          >
            <ChevronRight size={28} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
