import { useEffect, Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import { NavigationProvider } from '@/context/NavigationContext'

export default function PageLayout() {
  const location = useLocation()

  // Сбрасываем скролл при каждой смене маршрута
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <NavigationProvider>
      <div className="min-h-screen bg-primary flex flex-col">
        <Header />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-1"
          >
            <Suspense fallback={<div className="min-h-screen bg-black" />}>
              <Outlet />
            </Suspense>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </NavigationProvider>
  )
}
