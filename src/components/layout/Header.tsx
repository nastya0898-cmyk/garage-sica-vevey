import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Calendar, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useNavigation } from '@/context/NavigationContext'

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'À Propos', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const mobileMenuVariants = {
  closed: { opacity: 0, x: '100%' },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    x: '100%',
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const mobileLinkVariants = {
  closed: { opacity: 0, x: 40 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 + i * 0.06, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { isMenuOpen, toggleMenu, closeMenu } = useNavigation()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    closeMenu()
  }, [location.pathname, closeMenu])

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href)

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-400',
          scrolled ? 'glass-white shadow-header' : 'bg-transparent'
        )}
        style={{ height: 'var(--header-height)' }}
      >
        <div className="container-custom h-full flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center group shrink-0">
            <img
              src="/logo1.png"
              alt="Garage Sica Vevey"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={cn(
                  'flex items-center gap-1 text-sm font-body font-medium tracking-wide transition-colors duration-200 py-2 relative group',
                  isActive(link.href)
                    ? 'text-accent'
                    : 'text-white/90 hover:text-white'
                )}
              >
                {link.label}
                <span className={cn(
                  'absolute bottom-0 left-0 h-px bg-accent transition-all duration-300',
                  isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                )} />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+41219216521"
              className="flex items-center gap-2 text-sm font-body text-white/80 hover:text-white transition-colors"
            >
              <Phone size={14} />
              <span>021 921 65 21</span>
            </a>
            <Link to="/contact" className="btn-primary text-xs py-3 px-6">
              <Calendar size={14} />
              Rendez-vous
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  'block h-0.5 bg-white transition-all duration-300',
                  i === 0 && isMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6',
                  i === 1 && isMenuOpen ? 'opacity-0 w-6' : 'w-5',
                  i === 2 && isMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6',
                )}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            <div
              className="flex items-center justify-between px-6 border-b border-gray-800"
              style={{ height: 'var(--header-height)' }}
            >
              <Link to="/" onClick={closeMenu}>
                <img src="/logo1.png" alt="Garage Sica Vevey" className="h-12 w-auto object-contain" />
              </Link>
              <button
                onClick={closeMenu}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  custom={i}
                  variants={mobileLinkVariants}
                  initial="closed"
                  animate="open"
                >
                  <Link
                    to={link.href}
                    onClick={closeMenu}
                    className={cn(
                      'block py-3 font-display font-bold text-5xl md:text-6xl tracking-tight transition-colors duration-200',
                      isActive(link.href) ? 'text-accent' : 'text-white hover:text-accent'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.45 } }}
              className="px-8 py-8 border-t border-gray-800 space-y-4"
            >
              <a
                href="tel:+41219216521"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={16} />
                <span className="font-body text-sm">021 921 65 21</span>
              </a>
              <Link
                to="/contact"
                onClick={closeMenu}
                className="btn-primary w-full justify-center"
              >
                <Calendar size={16} />
                Prendre rendez-vous
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
